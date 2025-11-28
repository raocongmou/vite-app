import request from "../utils/request";

export function getWebSocketConnect(params: any) {
  return request({
    url: "/api/websocket/message/send",
    params: {
      msg: params.msg
    }
  });
}