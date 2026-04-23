#!/bin/bash

if [ -z "$1" ]; then
  echo "使用方法: ./build-teams-package.sh <あなたのHTTPS URL>"
  echo "例: ./build-teams-package.sh https://1234-56-78.ngrok.app"
  exit 1
fi

URL=$1
# 末尾のスラッシュを削除
URL=${URL%/}

echo "URL: $URL でTeams用パッケージを作成します..."

# Teamsフォルダがない場合は作成
mkdir -p .teams

# manifest.jsonの生成
cat << EOF > .teams/manifest.json
{
  "\$schema": "https://developer.microsoft.com/en-us/json-schemas/teams/v1.16/MicrosoftTeams.schema.json",
  "manifestVersion": "1.16",
  "version": "1.0.0",
  "id": "e422c54f-1246-4cb4-9721-cb9da76fa65e",
  "packageName": "com.antigravity.teamsattendance",
  "developer": {
    "name": "Demura Laboratory",
    "websiteUrl": "$URL",
    "privacyUrl": "$URL/privacy",
    "termsOfUseUrl": "$URL/terms"
  },
  "icons": {
    "color": "color.png",
    "outline": "outline.png"
  },
  "name": {
    "short": "出欠管理",
    "full": "Teams出欠管理アプリ"
  },
  "description": {
    "short": "クラスの出欠を管理します",
    "full": "生徒の出欠確認および教師向けの名簿管理と一括CSVダウンロード機能を提供するアプリです。"
  },
  "accentColor": "#6366f1",
  "configurableTabs": [
    {
      "configurationUrl": "$URL/config.html",
      "canUpdateConfiguration": true,
      "scopes": [
        "team"
      ]
    }
  ],
  "staticTabs": [
    {
      "entityId": "attendanceData",
      "name": "出欠管理",
      "contentUrl": "$URL/",
      "scopes": [
        "personal"
      ]
    }
  ],
  "permissions": [
    "identity",
    "messageTeamMembers"
  ],
  "validDomains": [
    "$(echo $URL | awk -F/ '{print $3}')"
  ]
}
EOF

# ダミーアイコンが存在しない場合のみ生成する
if [ ! -f .teams/color.png ]; then
  curl -s "https://dummyimage.com/192x192/6366f1/fff.png&text=T" -o .teams/color.png
fi
if [ ! -f .teams/outline.png ]; then
  curl -s "https://dummyimage.com/32x32/fff/000.png&text=T" -o .teams/outline.png
fi

# zipパッケージ化
cd .teams
zip -r ../TeamsAttendanceApp.zip manifest.json color.png outline.png > /dev/null
cd ..

echo ""
echo "✅ 成功！ 'TeamsAttendanceApp.zip' が作成されました。"
echo "Microsoft Teams の「アプリ」セクションから、このZIPファイルをアップロードして完了です。"
