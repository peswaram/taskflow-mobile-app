export const GlobalStyles = {
  colors: {
    primary10: '#dcdcdc',
    primary50: '#e4d9fd',
    primary100: '#c6affc',
    primary200: '#a281f0',
    primary400: '#5721d4',
    primary500: '#3c59b3',
    primary700: '#077eed',
    primary800: '#200364',
    primary900: '#000000',
    accent500: '#f7bc0c',
    error50: '#fcc4e4',
    error500: '#9b095c',
    gray500: '#726f78',
    gray700: '#221c30',
    topBottomTabBar: '#3c59b3',
    loginBackground: '#ffffff',
  },
};

// Simplified version for taskflow - no multi-client support
export const getClientStyles = (clientName) => {
  return GlobalStyles;
};