class TasksController < ApplicationController
  # Creates a new task from request params.
  # Returns 201 with the created task, or 422 with validation errors.
  def create
    task = Task.new(task_params)

    if task.save
      render json: serialize_task(task), status: :created
    else
      render json: { errors: task.errors.messages }, status: :unprocessable_entity
    end
  end

  # Lists tasks ordered by creation date (newest first).
  def index
    tasks = Task.order_by(created_at: :desc)
    render json: tasks.map { |task| serialize_task(task) }
  end

  # Updates only the status of a task by id.
  # Returns 404 when the task does not exist.
  def update
    task = Task.find(params[:id])

    if task.update(update_task_params)
      render json: serialize_task(task)
    else
      render json: { errors: task.errors.full_messages }, status: :unprocessable_entity
    end
  rescue Mongoid::Errors::DocumentNotFound
    render json: { message: 'Tarea no encontrada.' }, status: :not_found
  end

  private

  # Strong params for task creation.
  def task_params
    params.require(:task).permit(:title, :description, :status)
  end

  # Strong params for task status updates.
  def update_task_params
    params.require(:task).permit(:status)
  end

  # Normalizes task output to the API response contract.
  def serialize_task(task)
    {
      id: task.id.to_s,
      title: task.title,
      description: task.description,
      status: task.status,
      createdAt: task.created_at,
      updatedAt: task.updated_at
    }
  end
end