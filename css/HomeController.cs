using Microsoft.AspNetCore.Mvc;

namespace Kotodama.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}