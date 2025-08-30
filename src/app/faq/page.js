/**
 * FAQ页面组件
 * 提供Grow a Garden游戏相关的常见问题和解答
 * 包含结构化数据以提升SEO效果
 */
export const metadata = {
  title: 'FAQ - Grow a Garden Cooking Recipes Guide | Garden Recipes',
  description: 'Frequently asked questions about Grow a Garden cooking system, recipe crafting, ingredient management, cooking tips and reward mechanisms.',
  keywords: 'Grow a Garden, cooking recipes, FAQ, game guide, recipe crafting, Chris P Bacon, Roblox game',
  openGraph: {
    title: 'FAQ - Grow a Garden Cooking Recipes Guide',
    description: 'Comprehensive FAQ about Grow a Garden cooking system covering all recipe crafting and cooking strategy guides.',
    type: 'website',
  },
};

/**
 * FAQ数据结构
 * 包含问题、答案和分类信息
 */
const faqData = [
  {
    category: 'Cooking Basics',
    questions: [
      {
        id: 'what-is-cooking-system',
        question: 'What is the Grow a Garden cooking system?',
        answer: 'The Grow a Garden cooking system allows players to use harvested crops to create various foods. Players can use a Cooking Kit in their garden to cook, and the prepared food can be used to craft pet bags, trade with other players, or feed to Chris P. Bacon NPC for rewards.'
      },
      {
        id: 'how-to-start-cooking',
        question: 'How do I start cooking?',
        answer: 'First, you need to obtain a Cooking Kit, which looks like a large pot. Place the Cooking Kit in your garden, then collect the required ingredients. Each recipe requires specific ingredients, designated pot colors, and set cooking times.'
      },
      {
        id: 'cooking-benefits',
        question: 'What are the benefits of cooking?',
        answer: 'Cooking can transform ordinary crops into more valuable food. The prepared food can be used to craft pet bags, trade with other players for better items, or feed to Chris P. Bacon for various rewards including rare pets, equipment, and currency.'
      }
    ]
  },
  {
    category: 'Common Recipe Crafting',
    questions: [
      {
        id: 'cake-recipe',
        question: 'How do I make a Cake?',
        answer: 'Cake requires 1 watermelon and 2 corn. This is a popular recipe because the ingredients are relatively easy to obtain. Put the ingredients in the cooking pot and wait for cooking to complete. Cake usually gives decent rewards.'
      },
      {
        id: 'pizza-recipe',
        question: 'What ingredients does Pizza need?',
        answer: 'Pizza is a complex recipe that requires multiple ingredients including flour, cheese, tomatoes, etc. Although the ingredient list is complex, pizza usually provides rich rewards and is worth the challenge to make.'
      },
      {
        id: 'soup-recipe',
        question: 'What is the Soup recipe?',
        answer: 'Soup is the simplest recipe, can be made with any fruits or vegetables, cooking time is 5 minutes, and can use any color pot. This is the perfect way to handle excess produce and an ideal starting point for beginners.'
      },
      {
        id: 'bamboo-recipes',
        question: 'How do I make recipes that require bamboo?',
        answer: 'Bamboo is a unique ingredient that requires special planning to grow. Make sure to leave space in your garden to plant bamboo, as some advanced recipes require it. Bamboo takes longer to grow, so plan ahead.'
      }
    ]
  },
  {
    category: 'Cooking Tips & Strategies',
    questions: [
      {
        id: 'cooking-success-rate',
        question: 'How do I improve cooking success rate?',
        answer: 'Ensure you use the correct ingredient combinations, choose the appropriate pot colors, and strictly follow cooking times. Using high-quality or mutated crops as ingredients can significantly improve food grade and reward value.'
      },
      {
        id: 'chris-bacon-timing',
        question: 'When should I feed Chris P. Bacon?',
        answer: 'Chris P. Bacon has different food cravings every hour. Check what type of food he currently craves, make and feed him the corresponding food to get better rewards. If you have the food he craves, feed him immediately for the best rewards.'
      },
      {
        id: 'ingredient-management',
        question: 'How do I effectively manage cooking materials?',
        answer: 'It is recommended to plant diverse crops in your garden to meet different recipe needs. Save some rare or mutated crops specifically for advanced recipes. Plan planting times wisely to ensure you have enough fresh ingredients when needed.'
      },
      {
        id: 'best-recipes',
        question: 'Which recipes are most worth making?',
        answer: 'Divine and Prismatic tier recipes provide the best rewards, but require rare ingredients. For daily use, Cake (requires watermelon and 2 corn) is a good choice. Pizza, although complex in ingredients, offers rich rewards and is suitable as a challenge goal.'
      }
    ]
  },
  {
    category: 'Recipes & Cooking',
    questions: [
      {
        id: 'cooking-system',
        question: 'How does the cooking system work?',
        answer: 'The cooking system allows you to combine different crops to create dishes. Each dish has a rarity level, and using rarer ingredients typically results in more valuable dishes. Experiment with different crop combinations to discover new recipes.'
      },
      {
        id: 'recipe-discovery',
        question: 'How do I discover new recipes?',
        answer: 'New recipes are discovered by experimenting with different crop combinations in the cooking interface. Try mixing crops of similar types or themes, and pay attention to crop rarities. Some recipes may require specific mutations or event crops.'
      },
      {
        id: 'dish-rarity',
        question: 'What determines dish rarity?',
        answer: 'Dish rarity is typically determined by the rarity and quality of ingredients used. Using mythical or legendary crops, mutated ingredients, or special event crops can result in higher rarity dishes that are worth more Sheckles.'
      }
    ]
  },
  {
    category: 'Rewards & Trading System',
    questions: [
      {
        id: 'chris-bacon-rewards',
        question: 'What rewards does Chris P. Bacon give?',
        answer: 'Chris P. Bacon gives different tiers of rewards based on food quality: Common tier gives basic currency and reclaimers, Rare tier may give better items, Legendary, Divine and Prismatic tiers may give rare pets, advanced equipment and large amounts of currency.'
      },
      {
        id: 'food-trading',
        question: 'How do I trade food with other players?',
        answer: 'Prepared food can be traded with other players. High-quality food is very popular in the trading market, especially Divine and Prismatic tier food. You can exchange food for rare crops, pets, or other valuable items.'
      },
      {
        id: 'pet-bag-crafting',
        question: 'What is pet bag crafting?',
        answer: 'Cooked food can be used to craft pet bags. Different quality food creates pet bags containing different rarity pets. This is one of the important ways to obtain new pets, especially those rare pets that are difficult to obtain through other means.'
      },
      {
        id: 'maximize-cooking-profit',
        question: 'How do I maximize cooking profits?',
        answer: 'To maximize profits, pay attention to Chris P. Bacon\'s hourly cravings and make the food he wants. Use mutated or rare crops as ingredients to improve food quality. Plan cooking times wisely to ensure you can make and submit craved food in time for the best rewards.'
      }
    ]
  }
];

/**
 * 生成结构化数据用于SEO
 */
function generateStructuredData() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": []
  };

  faqData.forEach(category => {
    category.questions.forEach(item => {
      faqStructuredData.mainEntity.push({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      });
    });
  });

  return faqStructuredData;
}

export default function FAQPage() {
  const structuredData = generateStructuredData();

  return (
    <>
      {/* 结构化数据 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-6">
          {/* 页面标题 */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Cooking Recipes FAQ
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Detailed guide about Grow a Garden game cooking system, recipe crafting and reward mechanisms
            </p>
          </div>

          {/* FAQ内容 */}
          <div className="space-y-8">
            {faqData.map((category, categoryIndex) => (
              <div key={categoryIndex} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                {/* 分类标题 */}
                <div className="bg-gradient-to-r from-green-500 to-blue-600 px-6 py-4">
                  <h2 className="text-xl font-semibold text-white">
                    {typeof category.category === 'string' ? category.category : category.category?.name || 'Unknown Category'}
                  </h2>
                </div>
                
                {/* 问题列表 */}
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {category.questions.map((item, questionIndex) => (
                    <details key={item.id} className="group">
                      <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white pr-4">
                          {item.question}
                        </h3>
                        <svg 
                          className="w-5 h-5 text-gray-500 dark:text-gray-400 transform transition-transform duration-200 group-open:rotate-180" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="px-6 pb-6">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 底部提示 */}
          <div className="mt-12 text-center">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                Have more cooking-related questions?
              </h3>
              <p className="text-blue-800 dark:text-blue-200 mb-4">
                Can't find the cooking information you need? Check our complete recipe list or contact us for more help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/recipes" 
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  View Complete Recipe List
                </a>
                <a 
                  href="/contact" 
                  className="inline-flex items-center px-4 py-2 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}