import api from "./api";
import * as TokenService from "./token.service";

const register = (username: string, email: string, password: string) => {
    return api.post("/auth/signup", {
        username,
        email,
        password,
    });
};

const login = (username: string, password: string) => {
    return api
        .post("/auth/signin", {
            username,
            password,
        })
        .then((response) => {
            if (response.data.accessToken) {
                TokenService.setUser(response.data);
            }
            return response.data;
        });
};

const logout = () => {
    // Call backend to invalidate refresh token (optional but recommended)
    return api.post("/auth/signout").finally(() => {
        TokenService.removeUser();
    });
};

const getCurrentUser = () => {
    return TokenService.getUser();
};

const AuthService = {
    register,
    login,
    logout,
    getCurrentUser,
};

export default AuthService;
