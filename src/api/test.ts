import request from "../utils/request";

export function getTestList() {
    return request({
        url: "/bank/list",
        params: {
            
        }
    });
}
  