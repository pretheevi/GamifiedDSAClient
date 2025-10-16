
class ResponseHandler{
  static success(res) {
    const status = res.data.status;
    const statusCode = res.status;
    const message = res.data.message;
    const logger = {
      status,
      statusCode,
      message,
    }
    console.log(logger);
  }

  static error(err){
    const status = err.response.data.status;
    const statusCode = err.response.status;
    const message = err.response.data.message;
    const logger = {
      status,
      statusCode,
      message,
    }
    console.log(logger);

  }
}

export default ResponseHandler;