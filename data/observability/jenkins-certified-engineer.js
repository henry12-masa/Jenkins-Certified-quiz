window.quizData = window.quizData || {};
window.quizData.jenkins = [
  {
    "question": "【001】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点2）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【002】Declarative Pipelineでステージを定義するブロックはどれですか？（観点2）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【003】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点2）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【004】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点2）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【005】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点2）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【006】条件付きでstageを実行するディレクティブはどれですか？（観点2）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【007】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点2）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【008】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点2）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【009】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点2）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【010】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点2）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【011】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点3）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【012】Declarative Pipelineでステージを定義するブロックはどれですか？（観点3）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【013】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点3）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【014】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点3）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【015】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点3）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【016】条件付きでstageを実行するディレクティブはどれですか？（観点3）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【017】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点3）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【018】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点3）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【019】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点3）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【020】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点3）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【021】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点4）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【022】Declarative Pipelineでステージを定義するブロックはどれですか？（観点4）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【023】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点4）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【024】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点4）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【025】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点4）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【026】条件付きでstageを実行するディレクティブはどれですか？（観点4）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【027】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点4）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【028】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点4）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【029】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点4）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【030】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点4）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【031】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点5）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【032】Declarative Pipelineでステージを定義するブロックはどれですか？（観点5）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【033】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点5）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【034】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点5）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【035】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点5）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【036】条件付きでstageを実行するディレクティブはどれですか？（観点5）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【037】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点5）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【038】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点5）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【039】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点5）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【040】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点5）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【041】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点6）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【042】Declarative Pipelineでステージを定義するブロックはどれですか？（観点6）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【043】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点6）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【044】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点6）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【045】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点6）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【046】条件付きでstageを実行するディレクティブはどれですか？（観点6）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【047】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点6）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【048】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点6）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【049】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点6）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【050】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点6）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【051】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点7）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【052】Declarative Pipelineでステージを定義するブロックはどれですか？（観点7）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【053】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点7）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【054】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点7）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【055】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点7）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【056】条件付きでstageを実行するディレクティブはどれですか？（観点7）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【057】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点7）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【058】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点7）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【059】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点7）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【060】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点7）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【061】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点8）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【062】Declarative Pipelineでステージを定義するブロックはどれですか？（観点8）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【063】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点8）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【064】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点8）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【065】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点8）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【066】条件付きでstageを実行するディレクティブはどれですか？（観点8）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【067】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点8）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【068】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点8）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【069】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点8）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【070】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点8）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【071】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点9）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【072】Declarative Pipelineでステージを定義するブロックはどれですか？（観点9）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【073】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点9）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【074】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点9）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【075】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点9）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【076】条件付きでstageを実行するディレクティブはどれですか？（観点9）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【077】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点9）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【078】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点9）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【079】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点9）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【080】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点9）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【081】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点10）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【082】Declarative Pipelineでステージを定義するブロックはどれですか？（観点10）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【083】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点10）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【084】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点10）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【085】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点10）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【086】条件付きでstageを実行するディレクティブはどれですか？（観点10）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【087】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点10）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【088】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点10）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【089】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点10）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【090】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点10）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【091】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点11）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【092】Declarative Pipelineでステージを定義するブロックはどれですか？（観点11）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【093】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点11）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【094】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点11）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【095】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点11）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【096】条件付きでstageを実行するディレクティブはどれですか？（観点11）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【097】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点11）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【098】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点11）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【099】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点11）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【100】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点11）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【101】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点12）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【102】Declarative Pipelineでステージを定義するブロックはどれですか？（観点12）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【103】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点12）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【104】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点12）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【105】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点12）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【106】条件付きでstageを実行するディレクティブはどれですか？（観点12）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【107】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点12）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【108】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点12）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【109】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点12）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【110】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点12）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【111】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点13）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【112】Declarative Pipelineでステージを定義するブロックはどれですか？（観点13）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【113】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点13）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【114】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点13）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【115】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点13）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【116】条件付きでstageを実行するディレクティブはどれですか？（観点13）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【117】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点13）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【118】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点13）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【119】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点13）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【120】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点13）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【121】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点14）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【122】Declarative Pipelineでステージを定義するブロックはどれですか？（観点14）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【123】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点14）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【124】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点14）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【125】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点14）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【126】条件付きでstageを実行するディレクティブはどれですか？（観点14）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【127】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点14）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【128】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点14）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【129】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点14）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【130】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点14）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【131】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点15）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【132】Declarative Pipelineでステージを定義するブロックはどれですか？（観点15）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【133】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点15）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【134】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点15）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【135】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点15）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【136】条件付きでstageを実行するディレクティブはどれですか？（観点15）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【137】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点15）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【138】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点15）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【139】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点15）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【140】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点15）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【141】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点16）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【142】Declarative Pipelineでステージを定義するブロックはどれですか？（観点16）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【143】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点16）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【144】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点16）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【145】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点16）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【146】条件付きでstageを実行するディレクティブはどれですか？（観点16）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【147】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点16）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【148】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点16）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【149】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点16）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【150】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点16）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【151】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点17）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【152】Declarative Pipelineでステージを定義するブロックはどれですか？（観点17）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【153】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点17）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【154】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点17）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【155】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点17）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【156】条件付きでstageを実行するディレクティブはどれですか？（観点17）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【157】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点17）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【158】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点17）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【159】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点17）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【160】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点17）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【161】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点18）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【162】Declarative Pipelineでステージを定義するブロックはどれですか？（観点18）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【163】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点18）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【164】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点18）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【165】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点18）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【166】条件付きでstageを実行するディレクティブはどれですか？（観点18）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【167】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点18）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【168】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点18）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【169】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点18）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【170】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点18）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  },
  {
    "question": "【171】Jenkins Pipelineで宣言的パイプラインを定義する標準ファイルはどれですか？（観点19）",
    "choices": [
      "Jenkinsfile",
      "Dockerfile",
      "pom.xml",
      "Makefile"
    ],
    "answer": "Jenkinsfile",
    "explanation": "Jenkinsfileにpipeline構文を記述してリポジトリで管理します。"
  },
  {
    "question": "【172】Declarative Pipelineでステージを定義するブロックはどれですか？（観点19）",
    "choices": [
      "stages",
      "stepsOnly",
      "nodes",
      "jobs"
    ],
    "answer": "stages",
    "explanation": "stagesの中に複数のstageを配置します。"
  },
  {
    "question": "【173】Pipeline内で実行コマンドを記述する代表的なブロックはどれですか？（観点19）",
    "choices": [
      "steps",
      "views",
      "agents",
      "queues"
    ],
    "answer": "steps",
    "explanation": "各stageの中のstepsで処理を実行します。"
  },
  {
    "question": "【174】ビルドを実行するノードやコンテナを指定するディレクティブはどれですか？（観点19）",
    "choices": [
      "agent",
      "post",
      "when",
      "tools"
    ],
    "answer": "agent",
    "explanation": "agentでany、label、dockerなどを指定します。"
  },
  {
    "question": "【175】ビルド後処理をalways、success、failureなどで分けるブロックはどれですか？（観点19）",
    "choices": [
      "post",
      "after",
      "finally",
      "cleanupOnly"
    ],
    "answer": "post",
    "explanation": "postはPipelineやstageの終了後処理に使います。"
  },
  {
    "question": "【176】条件付きでstageを実行するディレクティブはどれですか？（観点19）",
    "choices": [
      "when",
      "ifOnly",
      "filter",
      "guard"
    ],
    "answer": "when",
    "explanation": "whenでブランチ名や式による条件を設定できます。"
  },
  {
    "question": "【177】Jenkinsで機密情報を安全に扱う標準機能はどれですか？（観点19）",
    "choices": [
      "Credentials",
      "Plain Text Log",
      "Workspace Cache",
      "View Folder"
    ],
    "answer": "Credentials",
    "explanation": "Credentialsにパスワードやトークンを保存して参照します。"
  },
  {
    "question": "【178】Jenkinsの分散ビルドで実行役になるマシンは一般に何と呼ばれますか？（観点19）",
    "choices": [
      "Agent",
      "Controller Only",
      "View",
      "Credential"
    ],
    "answer": "Agent",
    "explanation": "Controllerが管理し、Agentがジョブを実行します。"
  },
  {
    "question": "【179】Multibranch Pipelineが主に自動検出する対象はどれですか？（観点19）",
    "choices": [
      "リポジトリ内のブランチやPR",
      "OSユーザー一覧",
      "DNSゾーン",
      "メールボックス"
    ],
    "answer": "リポジトリ内のブランチやPR",
    "explanation": "SCM上のブランチごとにJenkinsfileを検出してジョブ化します。"
  },
  {
    "question": "【180】Jenkinsでプラグイン追加後に注意すべきことはどれですか？（観点19）",
    "choices": [
      "互換性と再起動要否を確認する",
      "必ず全ジョブを削除する",
      "認証を無効化する",
      "ビルド履歴を改ざんする"
    ],
    "answer": "互換性と再起動要否を確認する",
    "explanation": "プラグインは依存関係やJenkins本体バージョンとの相性確認が重要です。"
  }
];
