# SOUND VOLTEX ∇ 単曲VF API

`POST /api/volforce` に `Content-Type: application/json` で1譜面の入力を送ると、単曲VFを返す。

## リクエスト

本体は1譜面を表すJSONオブジェクト。以下の3項目はすべて必須。

| フィールド | 型     | 内容                                                                            |
| ---------- | ------ | ------------------------------------------------------------------------------- |
| `level`    | 数値   | 譜面レベル。1〜20.9、小数第1位まで                                              |
| `score`    | 整数   | 通常スコア。0〜10,000,000。PUCの場合は10,000,000                                |
| `clear`    | 文字列 | `PUC`、`UC`、`MXV`（MAXXIVE）、`EX`（EXCESSIVE）、`CLEAR`（EFFECTIVE）、`CRASH` |

```sh
curl -sS http://localhost:3000/api/volforce \
  -H 'Content-Type: application/json' \
  -d '{"level":18.3,"score":9923042,"clear":"EX"}'
```

## 計算処理

[Route Handler](../src/app/api/volforce/route.ts) がJSONを読み、[入力検証](../src/modules/sdvx/volforce/server.ts) の後に [計算関数](../src/modules/sdvx/volforce/calculate-volforce.ts) を呼ぶ。

| JSON の入力      | 計算コードの変数                          | 上の入力例での処理                                    |
| ---------------- | ----------------------------------------- | ----------------------------------------------------- |
| `level: 18.3`    | `levelTenths`                             | 10倍して整数の `183` として扱う                       |
| `score: 9923042` | `score`、`gradeCoefficient`               | 満点に対する比率を使い、グレードSの係数 `1.05` を選ぶ |
| `clear: "EX"`    | `clear`、`clearMedals[clear].coefficient` | EXCESSIVEの係数 `1.02` を選ぶ                         |

`18.3 × (9,923,042 ÷ 10,000,000) × 1.05 × 1.02 × 20` の小数点以下を切り捨てて `388` を得る。その値を10で割り、単曲VFの `38.8` に換算する。コード内ではレベルと係数を整数で掛け合わせ、切り捨ての直前に分母で倍率を調整する。

## 成功レスポンス（HTTP 200）

`vf` は小数第1位までの単曲VFを表すJSONの数値。末尾のゼロが必要な表示ではクライアント側で小数1桁に整形する。

```json
{ "vf": 38.8 }
```

## エラーレスポンス

`error.code` にエラー種別を返す。`INVALID_INPUT` では対象の `field` と日本語の `message` も返す。

| HTTP | エラーコード             | 条件                                           |
| ---- | ------------------------ | ---------------------------------------------- |
| 400  | `INVALID_JSON`           | JSONとして読めない                             |
| 400  | `INVALID_INPUT`          | 本体の形式、必須項目、値の範囲などの入力エラー |
| 415  | `UNSUPPORTED_MEDIA_TYPE` | Content-Typeが `application/json` 以外         |

計算ルールの参照先は [SDVX InfoのNABLA計算機](https://sdvx.info/tools/vf?lang=ja) と [SDVX Community GuideのVOLFORCE計算例](https://www.sdvx.org/en/compendium/volforce)。
