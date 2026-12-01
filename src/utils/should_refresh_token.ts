export function shouldRefreshToken(expiresAt: number): boolean {
    const currentTime = Date.now();
    const expirationTime = expiresAt * 1000;
  
    const bufferTime = 5 * 60 * 1000; 
  
    return expirationTime - currentTime <= bufferTime;
  }