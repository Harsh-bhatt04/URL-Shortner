// const sessionIdToUserMap = new Map()
import jwt from 'jsonwebtoken'
const secret = "harsh@1#2$3"

// export function setUser(id,user){
//     sessionIdToUserMap.set(id,user);
// }

export function setUser(user){
    return jwt.sign({
        _id: user._id,
        email: user.email,
    },secret)
}

// export function getUser(id){
//     return sessionIdToUserMap.get(id)
// }

export function getUser(token){
    if(!token) return null
    return jwt.verify(token,secret)
}