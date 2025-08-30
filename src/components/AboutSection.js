/**
 * 关于页面组件
 * 展示 Grow a Garden 游戏的核心系统介绍
 */
export default function AboutSection() {
  const systems = [
    {
      icon: '🌱',
      title: 'Planting System',
      description: 'Grow various crops in the game, harvest fresh ingredients to make delicious recipes',
      bgColor: 'bg-green-100 dark:bg-green-900',
      iconBg: 'bg-green-200 dark:bg-green-800'
    },
    {
      icon: '⏳',
      title: 'Cooking System', 
      description: 'Use harvested ingredients to make various recipes, experience rich cooking fun',
      bgColor: 'bg-orange-100 dark:bg-orange-900',
      iconBg: 'bg-orange-200 dark:bg-orange-800'
    },
    {
      icon: '⭐',
      title: 'Rarity System',
      description: 'From common to legendary, different rarity recipes bring different challenges and rewards',
      bgColor: 'bg-green-100 dark:bg-green-900',
      iconBg: 'bg-green-200 dark:bg-green-800'
    }
  ];

  return (
    <div className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            About Grow a Garden
          </h2>
        </div>

        {/* 系统介绍卡片 */}
        <div className="grid md:grid-cols-3 gap-8">
          {systems.map((system, index) => (
            <div key={index} className="text-center">
              {/* 图标 */}
              <div className={`w-20 h-20 ${system.iconBg} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <span className="text-3xl">{system.icon}</span>
              </div>
              
              {/* 标题 */}
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                {system.title}
              </h3>
              
              {/* 描述 */}
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm mx-auto">
                {system.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}