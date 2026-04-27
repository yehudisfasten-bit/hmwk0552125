using hmwk052125.Data;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System;
using hmwk052125.Web.NewFolder;

namespace hmwk052125.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private string _connectionString;

        public OrdersController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }
        [HttpPost]
        [Route("addCake")]
        public void Add(Order order)
        {
            var repo = new OrdersRepo(_connectionString);
            repo.Add(order);
        }
        [HttpGet]
        [Route("getOrders")]
        public List<Order> GetOrders()
        {
            var repo = new OrdersRepo(_connectionString);
            return repo.GetOrders();
        }
        [HttpGet]
        [Route("getSingleOrder")]
        public Order GetOrder(int id)
        {
                var repo = new OrdersRepo(_connectionString);
                var order = repo.GetOrder(id);
                return order;
        }
    }
}
