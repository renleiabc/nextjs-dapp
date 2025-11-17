pipeline {
  agent any

  parameters {
    string(
      name: 'IMAGE_NAME',
      defaultValue: 'crex-react',
      description: 'Docker 镜像名称'
    )
    string(
      name: 'IMAGE_TAG',
      defaultValue: 'latest',
      description: 'Docker 镜像标签'
    )
    booleanParam(
      name: 'TEST_BUILD',
      defaultValue: false,
      description: '云端打包？'
    )
    booleanParam(
      name: 'PUSH_IMAGE',
      defaultValue: false,
      description: '是否推送镜像？'
    )
  }

  environment {
    PROJECT_DIR   = "${WORKSPACE}"
    REMOTE_HOST   = '43.130.62.214'
    REMOTE_DIR    = "/opt/apps/${params.IMAGE_NAME}"
    SSH_CRED_ID   = 'crex-01'
    SSH_HOST     = 'host'
    REMOTE_LOCAL  = '192.168.1.212'
  }

  stages {
    stage('Checkout') {
      steps {
        // 清理工作区外的残留文件
        checkout([
          $class: 'GitSCM',
          branches: scm.branches,
          userRemoteConfigs: scm.userRemoteConfigs,
          extensions: [[$class: 'CleanBeforeCheckout']]
        ])
      }
    }

    stage('Build for Test') {
      when {
        expression { params.TEST_BUILD }
      }
      steps {

        echo '创建远程目录...'
        sshagent([SSH_CRED_ID]) {
          sh """
            ssh -o StrictHostKeyChecking=no root@${REMOTE_HOST} \
              "mkdir -p ${REMOTE_DIR}"
          """
        }


        echo '代码复制...'
        sshagent([SSH_HOST]) {
          sh """
            mkdir -p ~/.ssh
            ssh-keyscan -H ${REMOTE_LOCAL} >> ~/.ssh/known_hosts
            tar -czf - -C ${WORKSPACE} . \
            | ssh root@${REMOTE_HOST} \
             "rm -rf ${REMOTE_DIR} && mkdir -p ${REMOTE_DIR} && tar -xzf - -C ${REMOTE_DIR}"
          """
        }


        echo '远端打包...'
        sshagent([SSH_CRED_ID]) {
          sh """
            ssh -o StrictHostKeyChecking=no root@${REMOTE_HOST} \
              "cd ${REMOTE_DIR} && \
              pnpm install && \
               pnpm build && \
               docker build -t ${params.IMAGE_NAME}:${params.IMAGE_TAG} . && \
               docker tag ${params.IMAGE_NAME}:${params.IMAGE_TAG} 172.26.0.10:8019/crex-prod/${params.IMAGE_NAME}:${params.IMAGE_TAG} && \
               docker push 172.26.0.10:8019/crex-prod/${params.IMAGE_NAME}:${params.IMAGE_TAG}"
          """
        }
      }
    }

    stage('Build Docker Image') {
      when {
        expression { !params.TEST_BUILD }
      }
      steps {
        sh "docker build -f Dockerfile_dev -t ${params.IMAGE_NAME}:${params.IMAGE_TAG} ."
        script {
          // 如果已有容器，先移除
          sh "docker rm -f ${params.IMAGE_NAME} || true"
          // 再后台启动新容器，映射 3000 端口
          sh """
            docker run -d \
              --name ${params.IMAGE_NAME} \
              -p 3000:3000 \
              ${params.IMAGE_NAME}:${params.IMAGE_TAG}
          """
        }
      }
    }
  }

  post {
    success {
      echo "✅ ${params.IMAGE_NAME}:${params.IMAGE_TAG} 构建并部署成功"
    }
    failure {
      echo '❌ 构建或部署失败，请检查日志'
    }
  }
}
