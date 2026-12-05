import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';
import { requireAuth } from 'utils/auth';
import { initTursoSchema, queryTurso } from 'utils/tursoClient';

function generateCertCode(type: string): string {
  const year = new Date().getFullYear();
  const prefixMap: Record<string, string> = {
    INTERNSHIP: 'INT',
    OFFER_LETTER: 'OFR',
    LOR: 'LOR',
    BADGE: 'BDG',
    EVENT: 'EVT',
  };
  const prefix = prefixMap[type] || 'CRT';
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `RR-${prefix}-${year}-${rand}`;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!requireAuth(req, res)) return;

  try {
    await initTursoSchema();

    if (req.method === 'GET') {
      const result = await queryTurso(
        `SELECT id, cert_code, recipient_name, recipient_email, type, role, department, start_date, end_date, issued_at, status, notes, created_at
         FROM certificates
         ORDER BY created_at DESC`,
      );
      return res.status(200).json({ certificates: result.rows || [] });
    }

    if (req.method === 'POST') {
      const {
        certCode,
        recipientName,
        recipientEmail,
        type = 'INTERNSHIP',
        role,
        department,
        startDate,
        endDate,
        issuedAt,
        notes,
      } = req.body;

      if (!recipientName || !role) {
        return res.status(400).json({ error: 'Recipient name and role are required' });
      }

      const id = crypto.randomUUID();
      const cleanType = String(type).toUpperCase();
      const finalCode = (certCode && String(certCode).trim().toUpperCase()) || generateCertCode(cleanType);
      const finalIssuedAt = issuedAt || new Date().toISOString().split('T')[0];

      await queryTurso(
        `INSERT INTO certificates (id, cert_code, recipient_name, recipient_email, type, role, department, start_date, end_date, issued_at, status, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'VALID', ?)`,
        [
          id,
          finalCode,
          recipientName.trim(),
          recipientEmail ? recipientEmail.trim() : null,
          cleanType,
          role.trim(),
          department ? department.trim() : null,
          startDate || null,
          endDate || null,
          finalIssuedAt,
          notes ? notes.trim() : null,
        ],
      );

      return res.status(201).json({
        success: true,
        certificate: {
          id,
          cert_code: finalCode,
          recipient_name: recipientName.trim(),
          recipient_email: recipientEmail ? recipientEmail.trim() : null,
          type: cleanType,
          role: role.trim(),
          department: department ? department.trim() : null,
          start_date: startDate || null,
          end_date: endDate || null,
          issued_at: finalIssuedAt,
          status: 'VALID',
          notes: notes ? notes.trim() : null,
        },
      });
    }

    if (req.method === 'PATCH') {
      const { id, status } = req.body;
      if (!id || !status) {
        return res.status(400).json({ error: 'id and status are required' });
      }

      const cleanStatus = String(status).toUpperCase();
      if (cleanStatus !== 'VALID' && cleanStatus !== 'REVOKED') {
        return res.status(400).json({ error: 'Status must be VALID or REVOKED' });
      }

      await queryTurso(`UPDATE certificates SET status = ? WHERE id = ?`, [cleanStatus, id]);
      return res.status(200).json({ success: true });
    }

    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) {
        return res.status(400).json({ error: 'id is required' });
      }
      await queryTurso(`DELETE FROM certificates WHERE id = ?`, [id]);
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err: any) {
    console.error('Admin certificates API error:', err);
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
