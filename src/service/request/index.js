import axios from "axios"; 
import { BASE_URL, TIMEOUT } from "./config"; 

class RMRequest {
 constructor(baseURL, timeout=10000) {
    this.instance = axios.create({
      baseURL,
      timeout,
    });
  }

  request(config) {
    // loadingStore.changeLoading(true);
    return new Promise((resolve, reject) => {
      this.instance
        .request(config)
        .then((res) => {
          resolve(res.data);
        })
        .catch((err) => {
          console.log("request err:", err);
          reject(err);
        });
         
    });
  }


  get (config) {
    return this.request({ ...config, method: "get" });

  }

  post (config) {
    return this.request({ ...config, method: "post" });
  }

}

export default new RMRequest( BASE_URL, TIMEOUT);