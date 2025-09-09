import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { StreamSource } from '../../types';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Save, 
  X,
  Users,
  CreditCard,
  Play,
  TrendingUp
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [streams, setStreams] = useState<StreamSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingStream, setEditingStream] = useState<StreamSource | null>(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeSubscriptions: 0,
    totalRevenue: 0,
    monthlyRevenue: 0
  });

  // Mock data - في التطبيق الحقيقي سيتم جلبها من قاعدة البيانات
  useEffect(() => {
    const mockStreams: StreamSource[] = [
      {
        id: '1',
        platform: 'youtube',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        title: 'البث المباشر الرئيسي',
        description: 'البث المباشر الرئيسي للمنصة',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        platform: 'facebook',
        url: 'https://www.facebook.com/watch/live/?v=123456789',
        title: 'البث المباشر الاحتياطي',
        description: 'البث المباشر الاحتياطي من Facebook',
        isActive: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    const mockStats = {
      totalUsers: 1250,
      activeSubscriptions: 890,
      totalRevenue: 45000,
      monthlyRevenue: 12500
    };

    setTimeout(() => {
      setStreams(mockStreams);
      setStats(mockStats);
      setLoading(false);
    }, 1000);
  }, []);

  const handleAddStream = (streamData: Omit<StreamSource, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newStream: StreamSource = {
      ...streamData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setStreams([...streams, newStream]);
    setShowAddForm(false);
    toast.success('تم إضافة البث بنجاح');
  };

  const handleUpdateStream = (streamData: StreamSource) => {
    setStreams(streams.map(stream => 
      stream.id === streamData.id 
        ? { ...streamData, updatedAt: new Date() }
        : stream
    ));
    setEditingStream(null);
    toast.success('تم تحديث البث بنجاح');
  };

  const handleDeleteStream = (streamId: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا البث؟')) {
      setStreams(streams.filter(stream => stream.id !== streamId));
      toast.success('تم حذف البث بنجاح');
    }
  };

  const toggleStreamStatus = (streamId: string) => {
    setStreams(streams.map(stream => 
      stream.id === streamId 
        ? { ...stream, isActive: !stream.isActive, updatedAt: new Date() }
        : stream
    ));
    toast.success('تم تحديث حالة البث');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            لوحة التحكم الإدارية
          </h1>
          <p className="text-gray-600">
            مرحباً {user?.displayName}، إدارة البثوث والمستخدمين
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">إجمالي المستخدمين</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CreditCard className="w-6 h-6 text-green-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">الاشتراكات النشطة</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activeSubscriptions.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">الإيرادات الشهرية</p>
                <p className="text-2xl font-bold text-gray-900">{stats.monthlyRevenue.toLocaleString()} ج.م</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Play className="w-6 h-6 text-purple-600" />
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">البثوث النشطة</p>
                <p className="text-2xl font-bold text-gray-900">{streams.filter(s => s.isActive).length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Streams Management */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                إدارة البثوث المباشرة
              </h2>
              <button
                onClick={() => setShowAddForm(true)}
                className="btn-primary flex items-center"
              >
                <Plus className="w-4 h-4 ml-2" />
                إضافة بث جديد
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    البث
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    المنصة
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الحالة
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    آخر تحديث
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {streams.map((stream) => (
                  <tr key={stream.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {stream.title}
                        </div>
                        <div className="text-sm text-gray-500">
                          {stream.description}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        stream.platform === 'youtube' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {stream.platform === 'youtube' ? 'YouTube' : 'Facebook'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => toggleStreamStatus(stream.id)}
                        className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${
                          stream.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {stream.isActive ? (
                          <>
                            <Eye className="w-3 h-3 ml-1" />
                            نشط
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3 ml-1" />
                            غير نشط
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {stream.updatedAt.toLocaleDateString('ar-EG')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <button
                          onClick={() => setEditingStream(stream)}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteStream(stream.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Stream Modal */}
        {showAddForm && (
          <StreamForm
            onSave={handleAddStream}
            onCancel={() => setShowAddForm(false)}
          />
        )}

        {/* Edit Stream Modal */}
        {editingStream && (
          <StreamForm
            stream={editingStream}
            onSave={handleUpdateStream}
            onCancel={() => setEditingStream(null)}
          />
        )}
      </div>
    </div>
  );
};

// Stream Form Component
interface StreamFormProps {
  stream?: StreamSource;
  onSave: (stream: any) => void;
  onCancel: () => void;
}

const StreamForm: React.FC<StreamFormProps> = ({ stream, onSave, onCancel }) => {
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    platform: 'youtube' | 'facebook';
    url: string;
    isActive: boolean;
  }>({
    title: stream?.title || '',
    description: stream?.description || '',
    platform: stream?.platform || 'youtube',
    url: stream?.url || '',
    isActive: stream?.isActive ?? true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {stream ? 'تعديل البث' : 'إضافة بث جديد'}
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                عنوان البث
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                الوصف
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="input-field"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                المنصة
              </label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({...formData, platform: e.target.value as 'youtube' | 'facebook'})}
                className="input-field"
              >
                <option value="youtube">YouTube</option>
                <option value="facebook">Facebook</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                رابط البث
              </label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({...formData, url: e.target.value})}
                className="input-field"
                required
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="isActive" className="mr-2 block text-sm text-gray-900">
                نشط
              </label>
            </div>

            <div className="flex items-center justify-end space-x-3 space-x-reverse pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="btn-secondary"
              >
                <X className="w-4 h-4 ml-2" />
                إلغاء
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                <Save className="w-4 h-4 ml-2" />
                حفظ
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
