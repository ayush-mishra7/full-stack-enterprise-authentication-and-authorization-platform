export const getUser = () => {
    const userStr = localStorage.getItem("user");
    if (userStr) return JSON.parse(userStr);
    return null;
};

export const setUser = (user: any) => {
    localStorage.setItem("user", JSON.stringify(user));
};

export const removeUser = () => {
    localStorage.removeItem("user");
};

export const getLocalAccessToken = () => {
    const user = getUser();
    return user?.accessToken;
};

export const getLocalRefreshToken = () => {
    const user = getUser();
    return user?.refreshToken;
};

export const updateLocalAccessToken = (token: string) => {
    const user = getUser();
    user.accessToken = token;
    setUser(user);
};
