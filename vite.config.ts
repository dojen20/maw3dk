import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Phone, 
  Mail, 
  Calendar,
  Star,
  ArrowLeft,
  User
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

// Mock clients data
const CLIENTS: any[] = [];

const ClientsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState<typeof CLIENTS[0] | null>(null);

  const filteredClients = CLIENTS.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.phone.includes(searchQuery) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const configs: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'info' }> = {
      active: { label: 'نشط', variant: 'success' },
      vip: { label: 'VIP', variant: 'warning' },
      inactive: { label: 'غير نشط', variant: 'danger' },
    };
    const config = configs[status] || configs.active;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-primary-950">إدارة العملاء</h1>
          <p className="text-neutral-600">عرض وإدارة بيانات العملاء</p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <Card className="p-6">
          <p className="text-3xl font-bold text-primary-950">{CLIENTS.length}</p>
          <p className="text-sm text-neutral-500">إجمالي العملاء</p>
        </Card>
        <Card className="p-6">
          <p className="text-3xl font-bold text-secondary-600">
            {CLIENTS.filter(c => c.status === 'active').length}
          </p>
          <p className="text-sm text-neutral-500">عملاء نشطين</p>
        </Card>
        <Card className="p-6">
          <p className="text-3xl font-bold text-accent-600">
            {CLIENTS.filter(c => c.status === 'vip').length}
          </p>
          <p className="text-sm text-neutral-500">عملاء VIP</p>
        </Card>
        <Card className="p-6">
          <p className="text-3xl font-bold text-primary-900">
            {CLIENTS.reduce((acc, c) => acc + c.totalSpent, 0).toLocaleString()} ر.س
          </p>
          <p className="text-sm text-neutral-500">إجمالي الإنفاق</p>
        </Card>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative max-w-md"
      >
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="البحث في العملاء..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pr-10 pl-4 py-3 bg-white border border-neutral-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
        />
      </motion.div>

      {/* Clients Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="text-right py-4 px-6 text-sm font-medium text-neutral-500">العميل</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-neutral-500">التواصل</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-neutral-500">الحجوزات</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-neutral-500">إجمالي الإنفاق</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-neutral-500">آخر زيارة</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-neutral-500">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredClients.map((client, index) => (
                  <motion.tr
                    key={client.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-neutral-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedClient(client)}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={client.avatar}
                          alt={client.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-primary-950">{client.name}</p>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-accent-400 text-accent-400" />
                            <span className="text-xs text-neutral-500">{client.rating}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm space-y-1">
                        <div className="flex items-center gap-2 text-neutral-600">
                          <Phone className="w-4 h-4" />
                          <span>{client.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-neutral-600">
                          <Mail className="w-4 h-4" />
                          <span>{client.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-primary-950">{client.appointmentsCount}</span>
                      <span className="text-sm text-neutral-500"> حجز</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-primary-900">{client.totalSpent} ر.س</span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-neutral-600">
                        <Calendar className="w-4 h-4" />
                        <span>{client.lastVisit}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {getStatusBadge(client.status)}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default ClientsManagement;
