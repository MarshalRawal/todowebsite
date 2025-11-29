module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,php}",
  ],
   safelist: [
    // Dynamically added via JS:
    'bg-orange-100',
    'text-orange-600',

    // Classes removed dynamically:
    'hover:bg-gray-200',

    // Classes present only in innerHTML and not directly in your static HTML:
    'border-b-[1px]',
    'border-b-[2px]',
    'border-t-[1px] ',
    'text-[11px]',
    'text-xs',
    'pb-3',
    'w-4/5',
    'px-2',
    'mx-auto',
    'justify-between',
    'group',
    'ml-2',
    'items-center',
    'text-gray-400',
    'invisible',
    'group-hover:visible',
    'group-hover:flex',
    'hover:text-gray-500',
    'hover:bg-gray-100',
    'rounded-sm',
    'justify-center',
    'mr-1',
    'hover:cursor-pointer',
    'text-gray-300',
    'pt-4',
    'pl-3',
    'text-md',
    'text-sm',
    'hidden',
    'gap-1',
    'flex',
    'fixed', 
    'inset-0',
    'bg-black/50',
    'z-50',
    'w-[42%]',
    'py-1',
    'text-2xl'
    // Any others you dynamically add later should be appended here
  ],
  theme: {
    extend: {
      colors: {
        darkgray: "#202020",
      },
    },
  },
  plugins: [],
};
