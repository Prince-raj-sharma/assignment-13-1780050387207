import React from 'react';
import type { Order } from './App';

interface Props {
  orders: Order[];
  selectedStatus:
    | 'all'
    | 'received'
    | 'in_cleaning'
    | 'ready'
    | 'delivered';
}

const statusLabel: Record<string, string> = {
  received: 'Received',
  in_cleaning: 'In Cleaning',
  ready: 'Ready for Pickup',
  delivered: 'Delivered',
};

export const OrdersList: React.FC<Props> = ({
  orders,
  selectedStatus,
}) => {
  const hasMatchingGarments = orders.some((order) =>
    selectedStatus === 'all'
      ? order.garments.length > 0
      : order.garments.some(
          (g) => g.status === selectedStatus
        )
  );

  if (!hasMatchingGarments) {
    return <p>No garments match the selected status.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {orders.map((order) => {
        const filteredGarments =
          selectedStatus === 'all'
            ? order.garments
            : order.garments.filter(
                (g) => g.status === selectedStatus
              );

        if (filteredGarments.length === 0) {
          return null;
        }

        return (
          <div
            key={order.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: 4,
              padding: '0.75rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <strong>{order.id}</strong>
              <span>{order.customerName}</span>
            </div>

            <small>
              Created: {new Date(order.createdAt).toLocaleString()}
            </small>

            <ul>
              {filteredGarments.map((g) => (
                <li key={g.id}>
                  {g.description} -{' '}
                  <em>{statusLabel[g.status] ?? g.status}</em>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
};