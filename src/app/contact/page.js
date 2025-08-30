/**
 * Contact页面组件
 * 提供联系信息和联系方式的静态展示页面
 */
export const metadata = {
  title: 'Contact Us - Garden Recipes',
  description: 'Get in touch with the Garden Recipes team. We\'d love to hear from you!',
  keywords: ['contact', 'garden recipes', 'support', 'feedback', 'email'],
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-6">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We'd love to hear from you! Get in touch with any questions, suggestions, or feedback.
          </p>
        </div>

        {/* 联系信息卡片 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* 联系方式 */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Get in Touch
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Email</h3>
                    <a href="mailto:huangr133@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                      huangr133@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Response Time</h3>
                    <p className="text-gray-600 dark:text-gray-300">Usually within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 联系说明 */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                How Can We Help?
              </h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">🍳 Recipe Questions</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Have questions about our recipes or cooking techniques? We're here to help!
                  </p>
                </div>
                
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">🌱 Garden Tips</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Need advice on growing ingredients for your recipes? Share your gardening questions.
                  </p>
                </div>
                
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">💡 Suggestions</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Have ideas for new features or improvements? We'd love to hear your feedback.
                  </p>
                </div>
                
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">🔧 Technical Support</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Experiencing issues with the website? Let us know and we'll fix it quickly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 额外信息 */}
        <div className="text-center">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Thank You for Your Interest!
            </h3>
            <p className="text-blue-800 dark:text-blue-200">
              Garden Recipes is a community-driven project. Your feedback and suggestions help us grow and improve.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}