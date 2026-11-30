export type SignupRequestDto={
    email:string,
    password:string,
    data:{
        name:string,
        jobTitle?:string
    }

}