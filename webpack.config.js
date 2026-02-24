import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true,
    // مهم جداً لضمان تحميل الملفات من المسار الصحيح
    publicPath: '/', 
  },
  devServer: {
    static: {
      directory: path.join(__dirname, "public"),
    },
    port: 9000,
    hot: true,
  },
  module: {
    rules: [
      {
        test: /\.html$/i,
        loader: "html-loader",
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'images/[name][ext]'
        }
      },
     
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
  type: 'asset/resource', // يخبر ويبباك باستخراج الملفات كملفات منفصلة
  generator: {
    filename: 'fonts/[name].[hash][ext]' 
  }
        
      },
      {
        test: /\.css$/i,
        use: [
          // تأكد من استخدام loader الاستخراج لتقليل الفجوة الزمنية
          MiniCssExtractPlugin.loader, 
          "css-loader"
        ],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html',
      // إضافة الخصائص التالية تضمن وضع ملفات الـ CSS في الـ Head بشكل صحيح
      inject: 'body', 
      scriptLoading: 'defer' // يمنع الـ JS من تعطيل رسم التنسيقات
    }),
    new MiniCssExtractPlugin({
      filename: 'css/main.css',
    }),
  ],
};