"use client"

import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react"
import { toast } from "sonner"

interface IUser {
  email: string
  userId: string
}

interface IAuthContext {
  user: IUser | null
  //   setUser: Dispatch<SetStateAction<IUser | null>>
  loading: boolean
  logout: () => Promise<void>
}

const AuthContext = createContext<IAuthContext | undefined>(undefined)

export const AuthProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null)
  const [loading, setLoading] = useState(true)

  // 🔹 On mount, check if a valid session exists
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include", // ✅ ensures cookie is sent
        })

        if (res.ok) {
          const data = await res.json()
          setUser(data.user) // e.g., { userId, email }
        } else {
          setUser(null)
        }
      } catch (err) {
        console.error("Session check failed:", err)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkSession()
  }, [])

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" })
     toast.success('Sign out Successfull ', {
        description: "Redirecting to login.",
        duration: 3000,
        position: "top-right"
      })
    setUser(null)
    localStorage.removeItem("businessPlanData")
    localStorage.removeItem("businessPlanFinancialData")
    window.location.reload()
  }


  const values = {
    user,
    // setUser,
    loading,
    logout,
  }

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>
}

export const useAuthContext = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuthContext must be used inside AuthProvider")
  return context
}
