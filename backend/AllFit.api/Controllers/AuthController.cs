using AllFit.api.Data;
using AllFit.api.Models;
using Microsoft.AspNetCore.Mvc;

namespace AllFit.api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("register")]
        public IActionResult Register([FromBody] RegisterRequest request)
        {
            var existingUser = _context.Users.FirstOrDefault(u => u.Email == request.Email);

            if (existingUser != null)
            {
                return BadRequest(new { message = "Email bestaat al." });
            }

            var user = new User
            {
                Name = request.Name,
                Email = request.Email,
                Password = request.Password,
                SelectedPlan = request.SelectedPlan
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok(new
            {
                message = "Registratie gelukt",
                user.Id,
                user.Name,
                user.Email,
                user.SelectedPlan
            });
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            var user = _context.Users.FirstOrDefault(u =>
                u.Email == request.Email && u.Password == request.Password);

            if (user == null)
            {
                return Unauthorized(new { message = "Onjuiste e-mail of wachtwoord." });
            }

            return Ok(new
            {
                message = "Login gelukt",
                user.Id,
                user.Name,
                user.Email,
                user.SelectedPlan
            });
        }
    }
}