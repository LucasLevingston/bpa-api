export async function buildCsv(rows: Array<Record<string, string | number | null | undefined>>) {
   if (rows.length === 0) {
      return ''
   }

   const headers = Object.keys(rows[0])
   const escapeValue = (value: string | number | null | undefined) => {
      if (value === null || value === undefined) {
         return ''
      }

      const text = String(value)
      if (/[",\n;]/.test(text)) {
         return `"${text.replace(/"/g, '""')}"`
      }

      return text
   }

   const lines = [headers.join(';')]

   for (const row of rows) {
      lines.push(headers.map((header) => escapeValue(row[header])).join(';'))
   }

   return lines.join('\n')
}
