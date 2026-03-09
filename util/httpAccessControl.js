export async function getAccessControls(token) {
  // Mock implementation for now
  return {
    data: [
      {
        enabled: true,
        type: 'MANAGE',
        allowedUsers: ['admin', 'manager', 'supervisor']
      }
    ]
  };
}