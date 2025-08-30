/**
 * 稀有度筛选组件
 * @param {Array} rarities - 所有可用的稀有度列表
 * @param {string} selectedRarity - 当前选中的稀有度
 * @param {Function} onRarityChange - 稀有度变更回调函数
 */
export default function RarityFilter({ rarities, selectedRarity, onRarityChange }) {
  // 稀有度颜色映射
  const getRarityStyle = (rarity) => {
    const styles = {
      'Very Common': 'bg-gray-100 text-gray-700 border-gray-300',
      'Common': 'bg-green-100 text-green-700 border-green-300',
      'Uncommon': 'bg-blue-100 text-blue-700 border-blue-300',
      'Rare': 'bg-purple-100 text-purple-700 border-purple-300',
      'Epic': 'bg-orange-100 text-orange-700 border-orange-300',
      'Legendary': 'bg-red-100 text-red-700 border-red-300'
    };
    return styles[rarity] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const getSelectedStyle = (rarity) => {
    const styles = {
      'Very Common': 'bg-gray-500 text-white border-gray-500',
      'Common': 'bg-green-500 text-white border-green-500',
      'Uncommon': 'bg-blue-500 text-white border-blue-500',
      'Rare': 'bg-purple-500 text-white border-purple-500',
      'Epic': 'bg-orange-500 text-white border-orange-500',
      'Legendary': 'bg-red-500 text-white border-red-500'
    };
    return styles[rarity] || 'bg-gray-500 text-white border-gray-500';
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        Filter by Rarity
      </h3>
      
      <div className="flex flex-wrap gap-2">
        {/* 全部稀有度选项 */}
        <button
          onClick={() => onRarityChange('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
            selectedRarity === 'all'
              ? 'bg-gray-800 text-white border-gray-800 shadow-lg'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
          }`}
        >
          All Rarities
        </button>

        {/* 各个稀有度选项 */}
        {rarities.map((rarity) => (
          <button
            key={rarity}
            onClick={() => onRarityChange(rarity)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
              selectedRarity === rarity
                ? getSelectedStyle(rarity) + ' shadow-lg transform scale-105'
                : getRarityStyle(rarity) + ' hover:shadow-md'
            }`}
          >
            {rarity}
          </button>
        ))}
      </div>
    </div>
  );
}