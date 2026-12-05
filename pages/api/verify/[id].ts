import type { NextApiRequest, NextApiResponse } from 'next';
import { initTursoSchema, queryTurso } from 'utils/tursoClient';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawId = req.query.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  if (!id || !id.trim()) {
    return res.status(400).json({ error: 'Certificate ID is required' });
  }

  const cleanId = id.trim();

  try {
    await initTursoSchema();

    const result = await queryTurso(
      `SELECT id, cert_code, recipient_name, type, role, department, start_date, end_date, issued_at, status, notes
       FROM certificates
       WHERE UPPER(cert_code) = UPPER(?) OR id = ?
       LIMIT 1`,
      [cleanId, cleanId],
    );

    if (!result.rows || result.rows.length === 0) {
      return res.status(404).json({
        verified: false,
        error: 'Certificate not found. Please check the Certificate ID and try again.',
      });
    }

    const row = result.rows[0];
    const isValid = String(row.status || '').toUpperCase() === 'VALID';

    return res.status(200).json({
      verified: isValid,
      certificate: {
        id: row.id,
        certCode: row.cert_code,
        recipientName: row.recipient_name,
        type: row.type,
        role: row.role,
        department: row.department,
        startDate: row.start_date,
        endDate: row.end_date,
        issuedAt: row.issued_at,
        status: row.status,
        notes: row.notes,
      },
    });
  } catch (err: any) {
    console.error('Certificate verification error:', err);
    return res.status(500).json({ error: err.message || 'Failed to verify certificate' });
  }
}
