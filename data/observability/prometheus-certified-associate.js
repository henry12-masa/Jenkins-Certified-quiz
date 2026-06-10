window.quizData = window.quizData || {};
window.quizData.prometheus = [
  {
    "question": "【001】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点2）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【002】Prometheusの時系列データを問い合わせる言語はどれですか？（観点2）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【003】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点2）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【004】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点2）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【005】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点2）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【006】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点2）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【007】Node Exporterが主に公開する情報はどれですか？（観点2）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【008】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点2）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【009】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点2）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【010】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点2）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【011】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点3）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【012】Prometheusの時系列データを問い合わせる言語はどれですか？（観点3）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【013】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点3）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【014】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点3）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【015】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点3）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【016】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点3）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【017】Node Exporterが主に公開する情報はどれですか？（観点3）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【018】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点3）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【019】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点3）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【020】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点3）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【021】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点4）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【022】Prometheusの時系列データを問い合わせる言語はどれですか？（観点4）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【023】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点4）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【024】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点4）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【025】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点4）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【026】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点4）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【027】Node Exporterが主に公開する情報はどれですか？（観点4）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【028】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点4）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【029】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点4）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【030】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点4）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【031】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点5）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【032】Prometheusの時系列データを問い合わせる言語はどれですか？（観点5）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【033】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点5）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【034】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点5）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【035】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点5）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【036】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点5）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【037】Node Exporterが主に公開する情報はどれですか？（観点5）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【038】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点5）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【039】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点5）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【040】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点5）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【041】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点6）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【042】Prometheusの時系列データを問い合わせる言語はどれですか？（観点6）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【043】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点6）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【044】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点6）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【045】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点6）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【046】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点6）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【047】Node Exporterが主に公開する情報はどれですか？（観点6）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【048】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点6）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【049】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点6）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【050】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点6）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【051】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点7）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【052】Prometheusの時系列データを問い合わせる言語はどれですか？（観点7）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【053】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点7）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【054】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点7）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【055】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点7）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【056】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点7）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【057】Node Exporterが主に公開する情報はどれですか？（観点7）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【058】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点7）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【059】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点7）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【060】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点7）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【061】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点8）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【062】Prometheusの時系列データを問い合わせる言語はどれですか？（観点8）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【063】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点8）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【064】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点8）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【065】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点8）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【066】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点8）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【067】Node Exporterが主に公開する情報はどれですか？（観点8）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【068】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点8）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【069】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点8）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【070】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点8）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【071】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点9）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【072】Prometheusの時系列データを問い合わせる言語はどれですか？（観点9）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【073】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点9）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【074】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点9）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【075】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点9）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【076】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点9）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【077】Node Exporterが主に公開する情報はどれですか？（観点9）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【078】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点9）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【079】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点9）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【080】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点9）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【081】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点10）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【082】Prometheusの時系列データを問い合わせる言語はどれですか？（観点10）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【083】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点10）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【084】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点10）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【085】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点10）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【086】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点10）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【087】Node Exporterが主に公開する情報はどれですか？（観点10）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【088】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点10）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【089】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点10）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【090】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点10）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【091】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点11）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【092】Prometheusの時系列データを問い合わせる言語はどれですか？（観点11）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【093】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点11）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【094】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点11）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【095】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点11）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【096】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点11）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【097】Node Exporterが主に公開する情報はどれですか？（観点11）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【098】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点11）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【099】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点11）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【100】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点11）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【101】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点12）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【102】Prometheusの時系列データを問い合わせる言語はどれですか？（観点12）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【103】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点12）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【104】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点12）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【105】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点12）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【106】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点12）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【107】Node Exporterが主に公開する情報はどれですか？（観点12）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【108】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点12）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【109】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点12）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【110】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点12）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【111】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点13）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【112】Prometheusの時系列データを問い合わせる言語はどれですか？（観点13）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【113】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点13）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【114】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点13）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【115】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点13）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【116】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点13）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【117】Node Exporterが主に公開する情報はどれですか？（観点13）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【118】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点13）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【119】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点13）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【120】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点13）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【121】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点14）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【122】Prometheusの時系列データを問い合わせる言語はどれですか？（観点14）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【123】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点14）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【124】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点14）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【125】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点14）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【126】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点14）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【127】Node Exporterが主に公開する情報はどれですか？（観点14）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【128】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点14）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【129】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点14）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【130】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点14）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【131】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点15）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【132】Prometheusの時系列データを問い合わせる言語はどれですか？（観点15）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【133】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点15）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【134】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点15）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【135】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点15）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【136】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点15）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【137】Node Exporterが主に公開する情報はどれですか？（観点15）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【138】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点15）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【139】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点15）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【140】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点15）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【141】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点16）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【142】Prometheusの時系列データを問い合わせる言語はどれですか？（観点16）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【143】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点16）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【144】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点16）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【145】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点16）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【146】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点16）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【147】Node Exporterが主に公開する情報はどれですか？（観点16）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【148】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点16）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【149】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点16）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【150】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点16）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【151】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点17）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【152】Prometheusの時系列データを問い合わせる言語はどれですか？（観点17）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【153】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点17）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【154】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点17）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【155】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点17）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【156】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点17）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【157】Node Exporterが主に公開する情報はどれですか？（観点17）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【158】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点17）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【159】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点17）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【160】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点17）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【161】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点18）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【162】Prometheusの時系列データを問い合わせる言語はどれですか？（観点18）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【163】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点18）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【164】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点18）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【165】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点18）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【166】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点18）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【167】Node Exporterが主に公開する情報はどれですか？（観点18）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【168】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点18）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【169】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点18）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【170】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点18）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  },
  {
    "question": "【171】Prometheusが監視対象からメトリクスを取得する基本方式はどれですか？（観点19）",
    "choices": [
      "Pull型スクレイプ",
      "SMTP送信",
      "FTP同期",
      "手動CSV入力"
    ],
    "answer": "Pull型スクレイプ",
    "explanation": "PrometheusはHTTPエンドポイントを定期的にスクレイプします。"
  },
  {
    "question": "【172】Prometheusの時系列データを問い合わせる言語はどれですか？（観点19）",
    "choices": [
      "PromQL",
      "SQLPlus",
      "KQL only",
      "GraphQL"
    ],
    "answer": "PromQL",
    "explanation": "PromQLでメトリクスの集計やレート計算を行います。"
  },
  {
    "question": "【173】メトリクス名とラベルの組み合わせで識別されるものはどれですか？（観点19）",
    "choices": [
      "時系列",
      "ダッシュボード",
      "アラート通知先",
      "ユーザー権限"
    ],
    "answer": "時系列",
    "explanation": "同じメトリクス名でもラベル値が異なると別時系列になります。"
  },
  {
    "question": "【174】カウンタの増加率を見る代表的なPromQL関数はどれですか？（観点19）",
    "choices": [
      "rate()",
      "sum() only",
      "label_join() only",
      "absent() only"
    ],
    "answer": "rate()",
    "explanation": "rate()は一定範囲におけるCounterの秒間増加率を計算します。"
  },
  {
    "question": "【175】Prometheusでアラート通知のルーティングや抑制を担うコンポーネントはどれですか？（観点19）",
    "choices": [
      "Alertmanager",
      "Node Exporter",
      "Pushgateway",
      "Grafana Agent only"
    ],
    "answer": "Alertmanager",
    "explanation": "Alertmanagerは通知、silence、grouping、inhibitionを扱います。"
  },
  {
    "question": "【176】Prometheusの監視対象を自動検出する仕組みはどれですか？（観点19）",
    "choices": [
      "Service Discovery",
      "Index Lifecycle",
      "Role Mapping",
      "Saved Object"
    ],
    "answer": "Service Discovery",
    "explanation": "KubernetesやEC2などからターゲットを検出できます。"
  },
  {
    "question": "【177】Node Exporterが主に公開する情報はどれですか？（観点19）",
    "choices": [
      "OSやホストのメトリクス",
      "Gitの差分",
      "ユーザーのメール",
      "DNS証明書だけ"
    ],
    "answer": "OSやホストのメトリクス",
    "explanation": "CPU、メモリ、ディスクなどのホストメトリクスを公開します。"
  },
  {
    "question": "【178】Prometheusのデータ保存に使われる内蔵DBはどれですか？（観点19）",
    "choices": [
      "TSDB",
      "RDBMS",
      "LDAP",
      "Object Store only"
    ],
    "answer": "TSDB",
    "explanation": "PrometheusはローカルTSDBに時系列データを保存します。"
  },
  {
    "question": "【179】一時的なバッチジョブのメトリクス送信に使われることがあるコンポーネントはどれですか？（観点19）",
    "choices": [
      "Pushgateway",
      "Alertmanager",
      "Blackbox Exporter",
      "Kibana"
    ],
    "answer": "Pushgateway",
    "explanation": "短命ジョブのメトリクスをPrometheusが取得できるようにします。"
  },
  {
    "question": "【180】ラベル数や値が過剰に増える問題を何と呼ぶことが多いですか？（観点19）",
    "choices": [
      "高カーディナリティ",
      "低レイテンシ",
      "ゼロコピー",
      "ホットリロード"
    ],
    "answer": "高カーディナリティ",
    "explanation": "高カーディナリティは保存量やクエリ負荷を増やします。"
  }
];
