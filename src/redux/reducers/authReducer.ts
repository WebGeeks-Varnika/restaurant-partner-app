const LOGIN = 'LOGIN';
const LOGOUT = 'LOGOUT';

interface AuthState {
  isLoggedIn: boolean;
}

const initialState: AuthState = {
  isLoggedIn: false,
};

export default function authReducer(
  state = initialState,
  action: any
) {
  switch (action.type) {
    case LOGIN:
      return { isLoggedIn: true };
    case LOGOUT:
      return { isLoggedIn: false };
    default:
      return state;
  }
}
