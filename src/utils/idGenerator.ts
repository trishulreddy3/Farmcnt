/**
 * Utility functions for generating unique IDs for crops and contracts
 */

/**
 * Generate a unique crop ID with prefix
 * Format: CROP-YYYYMMDD-XXXXXX
 */
export const generateCropId = (): string => {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `CROP-${dateStr}-${randomStr}`;
};

/**
 * Generate a unique contract ID with prefix
 * Format: CONT-YYYYMMDD-XXXXXX
 */
export const generateContractId = (): string => {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `CONT-${dateStr}-${randomStr}`;
};

/**
 * Generate a unique chat room ID
 * Format: CHAT-XXXXXXXX
 */
export const generateChatRoomId = (): string => {
  const randomStr = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `CHAT-${randomStr}`;
};

/**
 * Generate a unique message ID
 * Format: MSG-XXXXXXXX
 */
export const generateMessageId = (): string => {
  const randomStr = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `MSG-${randomStr}`;
};

/**
 * Generate a unique response ID for contract responses
 * Format: RESP-XXXXXXXX
 */
export const generateResponseId = (): string => {
  const randomStr = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `RESP-${randomStr}`;
};

/**
 * Validate if an ID follows the expected format
 */
export const validateId = (id: string, type: 'crop' | 'contract' | 'chat' | 'message' | 'response'): boolean => {
  const patterns = {
    crop: /^CROP-\d{8}-[A-Z0-9]{6}$/,
    contract: /^CONT-\d{8}-[A-Z0-9]{6}$/,
    chat: /^CHAT-[A-Z0-9]{8}$/,
    message: /^MSG-[A-Z0-9]{8}$/,
    response: /^RESP-[A-Z0-9]{8}$/
  };
  
  return patterns[type].test(id);
};

/**
 * Extract date from crop or contract ID
 */
export const extractDateFromId = (id: string): Date | null => {
  const match = id.match(/^(CROP|CONT)-\d{8}-/);
  if (!match) return null;
  
  const dateStr = id.substring(5, 13); // Extract YYYYMMDD
  const year = parseInt(dateStr.substring(0, 4));
  const month = parseInt(dateStr.substring(4, 6)) - 1; // Month is 0-indexed
  const day = parseInt(dateStr.substring(6, 8));
  
  return new Date(year, month, day);
};

/**
 * Get a short display version of an ID (last 8 characters)
 */
export const getShortId = (id: string): string => {
  return id.slice(-8);
};
