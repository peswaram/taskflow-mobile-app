export function getIcon(appName) {
  try {
    // Try to load the icon
    return require('../assets/icon.png');
  } catch (error) {
    // Fallback to a placeholder or null
    console.log('Icon not found, using placeholder');
    return require('../assets/profileImagePlaceHolder.png');
  }
}