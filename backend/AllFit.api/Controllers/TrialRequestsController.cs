using AllFit.api.Data;
using AllFit.api.Models;
using Microsoft.AspNetCore.Mvc;

namespace AllFit.api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TrialRequestsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TrialRequestsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(_context.TrialRequests.ToList());
        }

        [HttpPost]
        public IActionResult Create([FromBody] TrialRequest request)
        {
            _context.TrialRequests.Add(request);
            _context.SaveChanges();

            return Ok(request);
        }
    }
}