import request from "../utils/request";

export async function login(data: any) {
  return request({
    url: '/api/auth/login',
    method: 'post',
    data
  })
}