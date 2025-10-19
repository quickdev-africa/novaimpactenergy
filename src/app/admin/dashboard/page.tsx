'use client';

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your iTel product configurator platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <span className="text-2xl font-bold text-dark">12</span>
            </div>
            <h3 className="font-semibold text-dark mb-1">Products</h3>
            <p className="text-sm text-gray-600">Active product listings</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🛒</span>
              </div>
              <span className="text-2xl font-bold text-dark">48</span>
            </div>
            <h3 className="font-semibold text-dark mb-1">Orders</h3>
            <p className="text-sm text-gray-600">This month</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
              <span className="text-2xl font-bold text-dark">156</span>
            </div>
            <h3 className="font-semibold text-dark mb-1">Customers</h3>
            <p className="text-sm text-gray-600">Total registered</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <span className="text-2xl font-bold text-dark">₦2.4M</span>
            </div>
            <h3 className="font-semibold text-dark mb-1">Revenue</h3>
            <p className="text-sm text-gray-600">This month</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-dark mb-6">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <p className="font-medium text-dark">New order received</p>
                  <p className="text-sm text-gray-600">Hybrid Solar Inverter 5.5kVA configured</p>
                  <p className="text-xs text-gray-500">2 minutes ago</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 text-sm">+</span>
                </div>
                <div>
                  <p className="font-medium text-dark">Product updated</p>
                  <p className="text-sm text-gray-600">Configuration options modified</p>
                  <p className="text-xs text-gray-500">15 minutes ago</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 text-sm">👤</span>
                </div>
                <div>
                  <p className="font-medium text-dark">New customer registered</p>
                  <p className="text-sm text-gray-600">john.doe@example.com</p>
                  <p className="text-xs text-gray-500">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-dark mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <button className="w-full bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-accent/90 transition-colors">
                Add New Product
              </button>
              <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Manage Configuration
              </button>
              <button className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
                View All Orders
              </button>
              <button className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                Export Analytics
              </button>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="mt-8">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-dark mb-6">System Status</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-dark">Database</p>
                  <p className="text-sm text-gray-600">Connected</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-dark">API Services</p>
                  <p className="text-sm text-gray-600">All systems operational</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-dark">Payment Gateway</p>
                  <p className="text-sm text-gray-600">Pending configuration</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}