---
id: eks
name: Amazon EKS
category: cloud
tagline: AWS 매니지드 Kubernetes
related: [kubernetes, aws, argocd]
---

## 개요
AWS가 컨트롤 플레인을 운영해 주는 매니지드 Kubernetes. 데이터 플레인(노드)은 EC2 또는 Fargate.

## 특징
- AWS IAM ↔ K8s RBAC 통합 (`aws-auth`)
- ALB Ingress Controller, AWS VPC CNI
- Auto Scaling: Cluster Autoscaler, Karpenter
- 노드 그룹: Managed Node Group / Fargate

## 메모
- 운영 도구: `eksctl`, Terraform AWS Provider
- ArgoCD + Helm + GitHub Actions / Jenkins 조합으로 GitOps 배포 흐름 구성
