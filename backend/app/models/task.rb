class Task
  # Enables Mongoid document behavior for this model.
  include Mongoid::Document
  # Auto-manages created_at and updated_at timestamps.
  include Mongoid::Timestamps

  field :title, type: String
  field :description, type: String
  field :status, type: String, default: "pending"

  # Database-level unique index to prevent duplicated titles.
  index({ title: 1 }, { unique: true, background: true })

  # Validates that title exists and is unique (case-insensitive).
  validates :title,
            presence: { message: "es obligatorio" },
            uniqueness: { case_sensitive: false, message: "Tarea duplicada, ya esta en uso." }
  # Limits status to the allowed states requested in the challenge.
  validates :status, inclusion: { in: %w[pending completed] }
end