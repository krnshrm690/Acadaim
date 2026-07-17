# Acadaim infrastructure — Repository Build Order Phase 1 step 3.
# NOT APPLIED. See ../README.md. Shape only — no provider credentials,
# no backend configured, no state file. Fill in `variables.tf` and a
# real `backend` block before this is safe to run against an account.

terraform {
  required_version = ">= 1.7"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # backend "s3" { ... } — intentionally omitted until a real account exists.
}

provider "aws" {
  region = var.aws_region
}

# --- Postgres (primary + read replica) -------------------------------------
# Engineering Architecture §11: managed Postgres, primary + replica, PITR.
resource "aws_db_instance" "primary" {
  count = var.provision ? 1 : 0

  identifier              = "${var.project}-${var.environment}-db"
  engine                  = "postgres"
  engine_version          = "16"
  instance_class          = var.db_instance_class
  allocated_storage       = 20
  backup_retention_period = 7
  multi_az                = var.environment == "production"
  skip_final_snapshot     = var.environment != "production"
}

resource "aws_db_instance" "replica" {
  count = var.provision && var.environment == "production" ? 1 : 0

  identifier          = "${var.project}-${var.environment}-db-replica"
  replicate_source_db = aws_db_instance.primary[0].identifier
  instance_class      = var.db_instance_class
  skip_final_snapshot = true
}

# --- Redis (Upstash-managed in practice; placeholder shape here) -----------
resource "aws_elasticache_cluster" "redis" {
  count = var.provision ? 1 : 0

  cluster_id      = "${var.project}-${var.environment}-redis"
  engine          = "redis"
  node_type       = var.redis_node_type
  num_cache_nodes = 1
}

# --- Media storage + CDN ----------------------------------------------------
resource "aws_s3_bucket" "media" {
  count  = var.provision ? 1 : 0
  bucket = "${var.project}-${var.environment}-media"
}

resource "aws_s3_bucket_public_access_block" "media" {
  count  = var.provision ? 1 : 0
  bucket = aws_s3_bucket.media[0].id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
