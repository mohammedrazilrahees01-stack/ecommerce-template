import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

type User = {
    email: string;
};

type AuthContextType = {
    user: User | null;
    login: (email: string, password: string) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(() => {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
    });

    // ✅ side-effect ONLY: sync to localStorage
    useEffect(() => {
        if (user) {
            localStorage.setItem("user", JSON.stringify(user));
        } else {
            localStorage.removeItem("user");
        }
    }, [user]);

    // ✅ FIXED: Added eslint-disable to ignore the unused password warning
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    function login(email: string, _password: string) {
        setUser({ email });
    }

    function logout() {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
}