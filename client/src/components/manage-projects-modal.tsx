"use client"

import type React from "react"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Edit } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ManageProjectsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ManageProjectsModal({ open, onOpenChange }: ManageProjectsModalProps) {
  const [editingProject, setEditingProject] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
  })

  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data: projects } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("/api/projects")
      if (!response.ok) throw new Error("Failed to fetch projects")
      return response.json()
    },
  })

  const updateProjectMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      const response = await fetch(`/api/projects/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          startDate: data.startDate ? new Date(data.startDate) : null,
          endDate: data.endDate ? new Date(data.endDate) : null,
        }),
      })
      if (!response.ok) throw new Error("Failed to update project")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      toast({
        title: "Başarılı",
        description: "Proje başarıyla güncellendi.",
      })
      setEditingProject(null)
      setFormData({ name: "", description: "", startDate: "", endDate: "" })
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Proje güncellenirken bir hata oluştu.",
        variant: "destructive",
      })
    },
  })

  const deleteProjectMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Failed to delete project")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      queryClient.invalidateQueries({ queryKey: ["analytics"] })
      toast({
        title: "Başarılı",
        description: "Proje başarıyla silindi.",
      })
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Proje silinirken bir hata oluştu.",
        variant: "destructive",
      })
    },
  })

  const handleEdit = (project: any) => {
    setEditingProject(project)
    setFormData({
      name: project.name,
      description: project.description || "",
      startDate: project.startDate ? new Date(project.startDate).toISOString().split("T")[0] : "",
      endDate: project.endDate ? new Date(project.endDate).toISOString().split("T")[0] : "",
    })
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingProject) {
      updateProjectMutation.mutate({ id: editingProject.id, data: formData })
    }
  }

  const handleDelete = (id: number) => {
    if (confirm("Bu projeyi silmek istediğinizden emin misiniz?")) {
      deleteProjectMutation.mutate(id)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Proje Yönetimi</DialogTitle>
        </DialogHeader>

        {editingProject && (
          <form onSubmit={handleUpdate} className="space-y-4 mb-6 p-4 border rounded-lg">
            <h3 className="text-lg font-semibold">Proje Düzenle</h3>
            <div className="space-y-2">
              <Label htmlFor="edit-name">Proje Adı</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Açıklama</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-startDate">Başlangıç Tarihi</Label>
                <Input
                  id="edit-startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-endDate">Bitiş Tarihi</Label>
                <Input
                  id="edit-endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={() => setEditingProject(null)}>
                İptal
              </Button>
              <Button type="submit" disabled={updateProjectMutation.isPending}>
                {updateProjectMutation.isPending ? "Güncelleniyor..." : "Güncelle"}
              </Button>
            </div>
          </form>
        )}

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Mevcut Projeler</h3>
          {projects?.map((project: any) => (
            <Card key={project.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center justify-between">
                  <span>{project.name}</span>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(project)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(project.id)}
                      disabled={deleteProjectMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {project.description && <p className="text-sm text-gray-600 mb-2">{project.description}</p>}
                <div className="flex space-x-4 text-sm text-gray-500">
                  {project.startDate && (
                    <span>Başlangıç: {new Date(project.startDate).toLocaleDateString("tr-TR")}</span>
                  )}
                  {project.endDate && <span>Bitiş: {new Date(project.endDate).toLocaleDateString("tr-TR")}</span>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
