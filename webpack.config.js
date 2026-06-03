const path = require('path'); // 1. Import Node's built-in path utility
const HtmlWebpackPlugin = require('html-webpack-plugin');
module.exports = {
  mode: 'development',        // 2. Set the environment mode
  entry: './js/index.js',    // 3. The starting point of your app
  output: {
    filename: 'main.js',      // 4. The name of the final bundled file
    path: path.resolve(__dirname, 'dist'), // 5. The absolute path to the destination folder
    clean:true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './js/template.html', // 3. Point to your template file
      filename: 'index.html',          // 4. The name of the output file in dist/
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/i,               // 1. Find any file ending in .css
        use: ['style-loader', 'css-loader'], // 2. Use these two loaders to process it
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i, // Find image files
        type: 'asset/resource',             // Emit them to the output directory automatically
      },
    ],
  },
};