import request from '@/utils/http'

export const getDeatil = (id)=>{
    return request({
        url:'/goods',
        params:{
            id
        }
    })
}