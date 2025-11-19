#!/usr/bin/env bash

# 环境
ENV=$1

source /etc/profile
source /root/.shrc

pnpm install

if [ "$ENV" == "prod" ]; then
    # 生产环境
    pnpm build:prod
else
    # 测试环境
    pnpm build:stage
fi