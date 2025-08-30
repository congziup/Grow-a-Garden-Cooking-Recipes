import Link from 'next/link';

/**
 * 关于页面组件
 * 介绍Garden Recipes项目的基本信息和功能特色
 */
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Garden Recipes
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Discover the Perfect Blend of Gardening and Cooking
          </p>
        </div>

        {/* 主要内容 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <div className="space-y-8">
            {/* 项目介绍 */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Project Overview
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Garden Recipes is a comprehensive platform that focuses on combining gardening and cooking. We are dedicated to helping users learn how to grow various vegetables, fruits, and herbs, while providing corresponding cooking recipes for a complete farm-to-table culinary journey.
              </p>
            </section>

            {/* 功能特色 */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Key Features
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    🌱 Growing Guides
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Detailed planting instructions including sowing times, growth cycles, and care tips.
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    🍳 Cooking Recipes
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Rich collection of recipes from simple home cooking to gourmet dishes.
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    📊 Rarity System
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Unique rarity classification system to understand ingredient value and difficulty.
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    🎯 Smart Categories
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Multi-dimensional categorization by ingredient type, cooking method, and difficulty.
                  </p>
                </div>
              </div>
            </section>

            {/* 使用说明 */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                How to Use
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    1
                  </span>
                  <p className="text-gray-600 dark:text-gray-300">
                    Browse recipe collections and filter by categories or rarity levels
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    2
                  </span>
                  <p className="text-gray-600 dark:text-gray-300">
                    View detailed recipe information including ingredients, cooking steps, and growing guides
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    3
                  </span>
                  <p className="text-gray-600 dark:text-gray-300">
                    Start growing according to the guides and create delicious dishes after harvest
                  </p>
                </div>
              </div>
            </section>

            {/* 联系信息 */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Contact Us
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                If you have any questions, suggestions, or want to share your gardening and cooking experiences, feel free to contact us.
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-gray-600 dark:text-gray-300">
                  📧 Email: contact@gardenrecipes.com<br/>
                  🌐 Website: www.gardenrecipes.com
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* 返回按钮 */}
        <div className="text-center">
          <Link 
            href="/" 
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * 生成页面元数据
 */
export function generateMetadata() {
  return {
    title: 'About Us - Garden Recipes',
    description: 'Learn about Garden Recipes project and explore the perfect combination of gardening and cooking. From seed to table, start your culinary journey.',
    keywords: 'gardening, growing, cooking, recipes, organic vegetables, home gardening',
  };
}