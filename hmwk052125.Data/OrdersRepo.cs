using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace hmwk052125.Data
{
    public class OrdersRepo
    {
        private readonly string _connectionString;
        public OrdersRepo(string connectionString)
        {
            _connectionString = connectionString;
        }
        public void Add(Order order)
        {
            using var context = new OrdersDataContext(_connectionString);
            context.Orders.Add(order);
            context.SaveChanges();
        }
        public List<Order> GetOrders()
        {
            using var context = new OrdersDataContext(_connectionString);
            var orders = context.Orders.ToList();
            return orders;
        }
        public Order GetOrder(int id)
        {
            using var context = new OrdersDataContext(_connectionString);
            var order = context.Orders.FirstOrDefault(o => o.Id == id);
            return order;
        }
    }
}
