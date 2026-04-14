using Microsoft.AspNetCore.Mvc;

namespace AllFit.api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestController : ControllerBase
    {
        [HttpGet]
        public IActionResult Get()
        {
            return Ok(new
            {
                message = "AllFit backend works"
            });
        }
    }
}