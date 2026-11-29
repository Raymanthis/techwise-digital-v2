/** Tells the team about a new enquiry; for now it only logs the id, as the email send arrives with ZeptoMail in Phase 4. */
export async function notifyEnquiry(doc: { id: number | string }): Promise<void> {
  console.info(`New enquiry stored: ${doc.id}`)
}
