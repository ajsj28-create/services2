export interface Istudent {
    fname: string
    lname: string
    contact: string
    email: string
    isActive: 'Yes' | 'No'
    id: string
}

export interface IstudentRes {
    data: Istudent
    msg: string
}