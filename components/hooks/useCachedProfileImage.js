import { useState, useEffect } from 'react';
import * as FileSystem from 'expo-file-system';

function useCachedProfileImage() {
  const [cachedImageUri, setCachedImageUri] = useState(null);

  // For now, return null - this is a simplified version
  return cachedImageUri;
}

export default useCachedProfileImage;