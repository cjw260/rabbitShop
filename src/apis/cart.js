import httpInstance from "@/utils/http";
//购物车添加
export const insertCart = (skuId,count) => {
    return httpInstance({
        url:'/member/cart',
        method:'POST',
        data:{
            skuId,
            count
        }
    })
}
//获取购物车商品
export const getCart = () => {
    return httpInstance({
        url: '/member/cart'
    })
}
//删除购物车商品
export const delCartAPI = (ids) => {
    return httpInstance({
        url: '/member/cart',
        method: 'DELETE',
        data:{
            ids
        }
    })
}
//合并购物车
export const mergeCartAPI = (data) => {
    return httpInstance({
        url: '/member/cart/merge',
        method: 'POST',
        data
    })
}