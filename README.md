# React + WordPress API Portfolio

WordPress REST APIから投稿データを取得し、Reactで一覧・検索・詳細ページを表示するWebアプリケーションです。

カスタム投稿・ACF（Advanced Custom Fields）のデータ取得や、Reactで実装した簡易的なカート機能も実装しています。

## Technologies

- React
- Vite
- React Router DOM
- JavaScript
- CSS
- WordPress
- WordPress REST API
- Advanced Custom Fields (ACF)

## Main Features

### 通常投稿

- WordPressの通常投稿をREST API経由で取得
- 投稿一覧の表示
- アイキャッチ画像の表示
- カテゴリーの表示
- 投稿日の表示
- 投稿タイトルによる検索
- 500msのデバウンス検索
- 検索ワードをURLクエリパラメータに保存
- 投稿詳細ページの表示
- 詳細ページ内でWordPress本文を表示
- 詳細ページ右側に投稿一覧を表示
- 検索中は検索結果のみを右側一覧に表示
- 一覧ページのスクロール位置を保存・復元

### カスタム投稿（Toy）

- カスタム投稿（toy）の取得・表示
- カスタムタクソノミー（toy-type）の表示
- ACFフィールドの表示
  - 商品画像
  - 商品価格
  - 発売日
  - 対象年齢
  - 商品説明

### カート機能

- 商品詳細ページから数量を指定してカートへ追加
- 同一商品の追加時は数量を加算
- カート内商品の一覧表示
- 商品の削除
- 小計（税込）の自動計算
- 購入ボタン押下時に注文データをJSON形式で生成し、バックエンド送信を想定したデータを表示（擬似実装）

## WordPress REST API

通常投稿

```
https://huku82.net/portfolio/wp-json/wp/v2/posts?_embed
```

カスタム投稿

```
https://huku82.net/portfolio/wp-json/wp/v2/toy?_embed
```

`_embed` を付けることで、投稿に紐づくカテゴリー情報やアイキャッチ画像情報を取得しています。

また、ACFの **Show in REST API** を有効化することで、カスタムフィールドのデータも取得しています。
