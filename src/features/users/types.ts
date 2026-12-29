export interface User {
  id: number
  name: string
  email: string
  role: string
  department: string
  location: string
  status: 'Active' | 'Away'
  joinedAt: string
  color: 'violet' | 'peach' | 'blue' | 'mint' | 'rose' | 'sand'
}
