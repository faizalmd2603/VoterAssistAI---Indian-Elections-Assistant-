import { describe, it, expect } from 'vitest';
import { getLocalResponse, FALLBACK_RESPONSES } from '../src/logic';

describe('Elections Assistant Logic', () => {
  it('should return "How to vote" response for relevant queries', () => {
    const response = getLocalResponse("How to vote?");
    expect(response).toBe(FALLBACK_RESPONSES.HOW_TO_VOTE);
  });

  it('should return "First-time voter" response for relevant queries', () => {
    const response = getLocalResponse("I am a first-time voter, what should I do?");
    expect(response).toBe(FALLBACK_RESPONSES.FIRST_TIME_VOTER);
  });

  it('should return "Required documents" response for relevant queries', () => {
    const response = getLocalResponse("Which documents do I need to vote?");
    expect(response).toBe(FALLBACK_RESPONSES.REQUIRED_DOCUMENTS);
  });

  it('should include Tamil Nadu specific info when asked', () => {
    const response = getLocalResponse("Tamil Nadu election details");
    expect(response).toContain("Tamil Nadu");
    expect(response).toContain("CEO Tamil Nadu");
  });

  it('should return a default response for unknown queries', () => {
    const response = getLocalResponse("What is the weather like?");
    expect(response).toContain("Bharat Vote Assistant");
    expect(response).toContain("official services");
  });
});
