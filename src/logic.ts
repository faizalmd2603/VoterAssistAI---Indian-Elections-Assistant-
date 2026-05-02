/**
 * Electoral Knowledge Base and Logic
 * This module contains fallback logic and structured data for the Elections Assistant.
 */

export interface ElectionInfo {
  title: string;
  url: string;
  description: string;
}

export const OFFICIAL_RESOURCES: Record<string, ElectionInfo> = {
  ECI: {
    title: "Election Commission of India",
    url: "https://eci.gov.in/",
    description: "Official portal for Indian elections and voter services."
  },
  ECINET: {
    title: "ECINET (Voter Services)",
    url: "https://voters.eci.gov.in/",
    description: "Digital window for citizen-centric voter services."
  },
  TN_CEO: {
    title: "CEO Tamil Nadu",
    url: "https://www.elections.tn.gov.in/",
    description: "Office of the Chief Electoral Officer, Tamil Nadu."
  }
};

export const FALLBACK_RESPONSES: Record<string, string> = {
  "HOW_TO_VOTE": `To vote in India:
1. Ensure your name is in the Electoral Roll.
2. Find your Polling Station.
3. Bring an EPIC card or an approved ID document (e.g., Aadhaar, PAN).
4. At the booth, the First Polling Officer checks your ID and name.
5. The Second Polling Officer marks your finger with indelible ink.
6. Press the button next to the candidate/party of your choice on the EVM.`,
  "FIRST_TIME_VOTER": `If you are a first-time voter:
1. You must be at least 18 years old on the qualifying date (Jan 1, Apr 1, Jul 1, or Oct 1).
2. Register online via https://voters.eci.gov.in/ or the Voter Helpline App.
3. Fill Form 6 for new registration.
4. Once verified, your name will be added to the electoral roll.`,
  "REQUIRED_DOCUMENTS": `Required documents for voting include:
- EPIC (Voter ID Card) - Preferable.
- If EPIC is not available, you can use:
  - Aadhaar Card
  - MGNREGA Job Card
  - Passbooks with photograph (Bank/Post Office)
  - Health Insurance Smart Card issued under Scheme of Ministry of Labour
  - Driving License
  - PAN Card
  - Smart Card issued by RGI under NPR
  - Indian Passport
  - Pension document with photograph
  - Service Identity Cards for central/state govt employees.`
};

/**
 * Basic keyword-based response logic (Fallback)
 */
export function getLocalResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("how to vote") || q.includes("process")) {
    return FALLBACK_RESPONSES.HOW_TO_VOTE;
  }
  if (q.includes("first") || q.includes("new voter") || q.includes("registration")) {
    return FALLBACK_RESPONSES.FIRST_TIME_VOTER;
  }
  if (q.includes("document") || q.includes("id") || q.includes("proof")) {
    return FALLBACK_RESPONSES.REQUIRED_DOCUMENTS;
  }
  if (q.includes("tamil nadu") || q.includes("tn")) {
    return "For Tamil Nadu specifically, you can check the CEO Tamil Nadu website at https://www.elections.tn.gov.in/ for local voter rolls and booth information.";
  }
  return "I'm your Bharat Vote Assistant. I can help with 'How to vote', 'First-time voter steps', and 'Required documents'. Please visit https://voters.eci.gov.in/ for official services.";
}
