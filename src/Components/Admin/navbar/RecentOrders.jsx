import React from 'react';

const RecentOrders = () => {
	const orders = [
		{ id: 'ORD-001', customer: 'Alice', date: '2025-10-01', total: '$120.00', status: 'Delivered' },
		{ id: 'ORD-002', customer: 'Bob', date: '2025-10-02', total: '$89.99', status: 'Processing' },
		{ id: 'ORD-003', customer: 'Charlie', date: '2025-10-03', total: '$45.00', status: 'Cancelled' },
	];

	return (
		<section className="bg-white shadow rounded-lg p-6 mb-6">
			<h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
			<div className="overflow-x-auto">
				<table className="w-full text-left">
					<thead>
						<tr className="text-sm text-gray-600">
							<th className="py-2">Order ID</th>
							<th className="py-2">Customer</th>
							<th className="py-2">Date</th>
							<th className="py-2">Total</th>
							<th className="py-2">Status</th>
						</tr>
					</thead>
					<tbody>
						{orders.map((o) => (
							<tr key={o.id} className="border-t">
								<td className="py-3">{o.id}</td>
								<td className="py-3">{o.customer}</td>
								<td className="py-3">{o.date}</td>
								<td className="py-3">{o.total}</td>
								<td className="py-3">
									<span className={`px-2 py-1 rounded-full text-sm ${
										o.status === 'Delivered' ? 'bg-green-100 text-green-800' : 
										o.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
									}`}>
										{o.status}
									</span>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
};

export default RecentOrders;
