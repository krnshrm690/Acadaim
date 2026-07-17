variable "provision" {
  description = "Set true only when actually applying against a real account. Defaults false so a stray `terraform apply` is a no-op."
  type        = bool
  default     = false
}

variable "project" {
  type    = string
  default = "acadaim"
}

variable "environment" {
  type    = string
  default = "development"
}

variable "aws_region" {
  type    = string
  default = "us-east-1"
}

variable "db_instance_class" {
  type    = string
  default = "db.t4g.micro"
}

variable "redis_node_type" {
  type    = string
  default = "cache.t4g.micro"
}
